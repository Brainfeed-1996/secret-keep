package main

import (
	"fmt"
	"log"
	"os"

	"secret-keep/backend/internal/handler"
	"secret-keep/backend/internal/middleware"
	"secret-keep/backend/internal/repository"
	"secret-keep/backend/pkg/database"
	"secret-keep/backend/pkg/logger"

	"github.com/gin-gonic/gin"
)

func main() {
	logger.Init()
	db := database.Connect()
	defer db.Close()

	redis := database.ConnectRedis()
	defer redis.Close()

	secretRepo := repository.NewSecretRepository(db)
	auditRepo := repository.NewAuditRepository(db)
	policyRepo := repository.NewPolicyRepository(db)

	secretHandler := handler.NewSecretHandler(secretRepo, auditRepo)
	authHandler := handler.NewAuthHandler(secretRepo)
	policyHandler := handler.NewPolicyHandler(policyRepo, auditRepo)

	router := gin.Default()

	api := router.Group("/api/v1")
	{
		auth := api.Group("/auth")
		{
			auth.POST("/login", authHandler.Login)
			auth.POST("/refresh", authHandler.Refresh)
		}

		secrets := api.Group("/secrets")
		secrets.Use(middleware.AuthMiddleware())
		{
			secrets.POST("", secretHandler.Create)
			secrets.GET("", secretHandler.List)
			secrets.GET("/:id", secretHandler.Get)
			secrets.PUT("/:id", secretHandler.Update)
			secrets.DELETE("/:id", secretHandler.Delete)
			secrets.POST("/:id/rotate", secretHandler.Rotate)
			secrets.POST("/:id/versions", secretHandler.AddVersion)
		}

		policies := api.Group("/policies")
		policies.Use(middleware.AuthMiddleware())
		{
			policies.POST("", policyHandler.Create)
			policies.GET("", policyHandler.List)
			policies.GET("/:id", policyHandler.Get)
			policies.PUT("/:id", policyHandler.Update)
			policies.DELETE("/:id", policyHandler.Delete)
		}

		audit := api.Group("/audit")
		audit.Use(middleware.AuthMiddleware())
		{
			audit.GET("/logs", auditHandler.List)
		}
	}

	health := router.Group("/health")
	{
		health.GET("/live", func(c *gin.Context) { c.JSON(200, gin.H{"status": "ok"}) })
		health.GET("/ready", func(c *gin.Context) {
			if err := db.DB().Ping(); err != nil {
				c.JSON(503, gin.H{"status": "error", "db": "unreachable"})
				return
			}
			c.JSON(200, gin.H{"status": "ok"})
		})
	}

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	addr := fmt.Sprintf(":%s", port)
	log.Printf("Secret Keep API démarrée sur %s", addr)
	if err := router.Run(addr); err != nil {
		log.Fatalf("Échec démarrage serveur: %v", err)
	}
}
