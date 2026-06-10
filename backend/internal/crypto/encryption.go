package crypto

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"errors"
	"fmt"
	"io"

	"golang.org/x/crypto/argon2"
)

const (
	KeySize   = 32
	NonceSize = 12
	SaltSize  = 16
)

type MasterKey []byte

type Envelope struct {
	Ciphertext []byte `json:"ciphertext"`
	Nonce      []byte `json:"nonce"`
	Version    int    `json:"version"`
}

type KeyDerivationParams struct {
	Memory      uint32
	Iterations  uint32
	Parallelism uint8
	Salt        []byte
	KeyLen      uint32
}

func DefaultKeyParams() KeyDerivationParams {
	return KeyDerivationParams{
		Memory:      64 * 1024,
		Iterations:  3,
		Parallelism: 2,
		KeyLen:      KeySize,
	}
}

func DeriveKey(password string, params KeyDerivationParams) ([]byte, error) {
	if params.Salt == nil {
		salt := make([]byte, SaltSize)
		if _, err := rand.Read(salt); err != nil {
			return nil, fmt.Errorf("génération sel: %v", err)
		}
		params.Salt = salt
	}

	key := argon2.Key([]byte(password), params.Salt, params.Iterations, params.Memory, params.Parallelism, params.KeyLen)
	return key, nil
}

func Encrypt(plaintext []byte, key []byte) (*Envelope, error) {
	if len(key) != KeySize {
		return nil, fmt.Errorf("taille clé invalide: %d, attendu %d", len(key), KeySize)
	}

	block, err := aes.NewCipher(key)
	if err != nil {
		return nil, fmt.Errorf("création cipher AES: %v", err)
	}

	aesGCM, err := cipher.NewGCM(block)
	if err != nil {
		return nil, fmt.Errorf("création GCM: %v", err)
	}

	nonce := make([]byte, aesGCM.NonceSize())
	if _, err := io.ReadFull(rand.Reader, nonce); err != nil {
		return nil, fmt.Errorf("génération nonce: %v", err)
	}

	ciphertext := aesGCM.Seal(nonce, nonce, plaintext, nil)

	return &Envelope{
		Ciphertext: ciphertext,
		Nonce:      nonce,
		Version:    1,
	}, nil
}

func Decrypt(envelope *Envelope, key []byte) ([]byte, error) {
	if len(key) != KeySize {
		return nil, fmt.Errorf("taille clé invalide: %d, attendu %d", len(key), KeySize)
	}

	block, err := aes.NewCipher(key)
	if err != nil {
		return nil, fmt.Errorf("création cipher AES: %v", err)
	}

	aesGCM, err := cipher.NewGCM(block)
	if err != nil {
		return nil, fmt.Errorf("création GCM: %v", err)
	}

	if len(envelope.Ciphertext) < aesGCM.NonceSize() {
		return nil, errors.New("ciphertext trop court")
	}

	nonce := envelope.Ciphertext[:aesGCM.NonceSize()]
	ciphertext := envelope.Ciphertext[aesGCM.NonceSize():]

	plaintext, err := aesGCM.Open(nil, nonce, ciphertext, nil)
	if err != nil {
		return nil, fmt.Errorf("déchiffrement échoué: %v", err)
	}

	return plaintext, nil
}

func HashSecret(secret []byte) string {
	hash := sha256.Sum256(secret)
	return base64.StdEncoding.EncodeToString(hash[:])
}
