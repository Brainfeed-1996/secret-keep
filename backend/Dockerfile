FROM golang:1.23-alpine AS builder

RUN apk add --no-cache gcc musl-dev git ca-certificates

WORKDIR /app

COPY go.mod go.sum ./
RUN go mod download

COPY backend/cmd/ ./cmd/
COPY backend/internal/ ./internal/
COPY backend/pkg/ ./pkg/
COPY backend/go.mod ./

RUN CGO_ENABLED=1 GOOS=linux go build -a -installsuffix cgo -ldflags="-s -w" \
  -o secret-keep-api ./cmd/api/main.go

FROM alpine:latest

RUN apk add --no-cache ca-certificates tzdata

RUN adduser -D -g '' appuser

WORKDIR /app/

COPY --from=builder --chown=appuser:appuser /app/secret-keep-api ./

RUN chmod +x secret-keep-api

EXPOSE 8080

USER appuser

ENTRYPOINT ["/app/secret-keep-api"]
