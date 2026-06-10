package domain

import (
	"time"

	"github.com/google/uuid"
)

type SecretStatus string

const (
	SecretStatusActive   SecretStatus = "active"
	SecretStatusRevoked  SecretStatus = "revoked"
	SecretStatusPending  SecretStatus = "pending"
	SecretStatusRotating SecretStatus = "rotating"
)

type Secret struct {
	ID          uuid.UUID   `json:"id" gorm:"type:uuid;default:gen_random_uuid();primaryKey"`
	Name        string      `json:"name" gorm:"size:255;not null"`
	Description *string     `json:"description" gorm:"size:512"`
	TenantID    uuid.UUID   `json:"tenant_id" gorm:"type:uuid;not null;index"`
	Status      SecretStatus `json:"status" gorm:"size:64;not null;index"`
	Version     int32       `json:"version" gorm:"not null;default:1"`
	CreatedBy   uuid.UUID   `json:"created_by" gorm:"type:uuid;not null"`
	CreatedAt   time.Time   `json:"created_at" gorm:"not null;index"`
	UpdatedAt   time.Time   `json:"updated_at" gorm:"not null"`
	LastRotated *time.Time  `json:"last_rotated" gorm:"index"`
	NextRotation *time.Time `json:"next_rotation" gorm:"index"`
	ExpiresAt   *time.Time  `json:"expires_at" gorm:"index"`
	Tags        []Tag       `json:"tags" gorm:"many2many:secret_tags;"`
	Policies    []Policy    `json:"policies" gorm:"many2many:secret_policies;"`
	Revisions   []SecretRevision
}

type SecretRevision struct {
	ID         uuid.UUID `json:"id" gorm:"type:uuid;default:gen_random_uuid();primaryKey"`
	SecretID   uuid.UUID `json:"secret_id" gorm:"type:uuid;not null;index"`
	Version    int32     `json:"version" gorm:"not null"`
	EncryptedValue []byte `json:"-" gorm:"type:bytea;not null"`
	CiphertextNonce []byte `json:"-" gorm:"type:bytea;not null"`
	CreatedBy  uuid.UUID `json:"created_by" gorm:"type:uuid;not null"`
	CreatedAt  time.Time `json:"created_at" gorm:"not null;index"`
	Checksum   string    `json:"checksum" gorm:"size:128;not null"`
}

type Tag struct {
	ID        uuid.UUID `json:"id" gorm:"type:uuid;default:gen_random_uuid();primaryKey"`
	TenantID  uuid.UUID `json:"tenant_id" gorm:"type:uuid;not null;index"`
	Key       string    `json:"key" gorm:"size:128;not null"`
	Value     string    `json:"value" gorm:"size:512;not null"`
	CreatedAt time.Time `json:"created_at" gorm:"not null"`
}

type Policy struct {
	ID          uuid.UUID `json:"id" gorm:"type:uuid;default:gen_random_uuid();primaryKey"`
	TenantID    uuid.UUID `json:"tenant_id" gorm:"type:uuid;not null;index"`
	Name        string    `json:"name" gorm:"size:255;not null"`
	Description *string   `json:"description" gorm:"size:512"`
	Effect      string    `json:"effect" gorm:"size:32;not null"`
	Actions     string    `json:"actions" gorm:"type:text;not null"`
	Resources   string    `json:"resources" gorm:"type:text;not null"`
	Principals  string    `json:"principals" gorm:"type:text;not null"`
	Conditions  string    `json:"conditions" gorm:"type:text"`
	Priority    int32     `json:"priority" gorm:"not null;default:100"`
	CreatedAt   time.Time `json:"created_at" gorm:"not null"`
	UpdatedAt   time.Time `json:"updated_at" gorm:"not null"`
}

type AuditLog struct {
	ID          uuid.UUID `json:"id" gorm:"type:uuid;default:gen_random_uuid();primaryKey"`
	TenantID    uuid.UUID `json:"tenant_id" gorm:"type:uuid;not null;index"`
	ActorID     uuid.UUID `json:"actor_id" gorm:"type:uuid;not null"`
	ActorType   string    `json:"actor_type" gorm:"size:64;not null"`
	Action      string    `json:"action" gorm:"size:128;not null"`
	Resource    string    `json:"resource" gorm:"size:256"`
	ResourceID  *uuid.UUID `json:"resource_id" gorm:"type:uuid"`
	IPAddress   string    `json:"ip_address" gorm:"size:64"`
	UserAgent   string    `json:"user_agent" gorm:"size:512"`
	RequestID   string    `json:"request_id" gorm:"size:128"`
	Metadata    string    `json:"metadata" gorm:"type:text"`
	Status      string    `json:"status" gorm:"size:64;not null"`
	Error       *string   `json:"error" gorm:"size:1024"`
	CreatedAt   time.Time `json:"created_at" gorm:"not null;index"`
}

type RotationJob struct {
	ID          uuid.UUID `json:"id" gorm:"type:uuid;default:gen_random_uuid();primaryKey"`
	TenantID    uuid.UUID `json:"tenant_id" gorm:"type:uuid;not null;index"`
	SecretID    uuid.UUID `json:"secret_id" gorm:"type:uuid;not null;index"`
	Status      string    `json:"status" gorm:"size:64;not null;index"`
	ScheduledAt time.Time `json:"scheduled_at" gorm:"not null;index"`
	StartedAt   *time.Time
	CompletedAt *time.Time
	TriggeredBy uuid.UUID `json:"triggered_by" gorm:"type:uuid;not null"`
	Error       *string   `json:"error" gorm:"size:1024"`
	CreatedAt   time.Time `json:"created_at" gorm:"not null"`
	UpdatedAt   time.Time `json:"updated_at" gorm:"not null"`
}
