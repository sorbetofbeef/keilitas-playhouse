CREATE TABLE "auth_users" (
	"user_id" varchar(20) PRIMARY KEY UNIQUE,
	"user_email" varchar(255) NOT NULL UNIQUE,
	"username" varchar(255) NOT NULL,
	"access_token" varchar(600) NOT NULL,
	"access_expirey" varchar(255) NOT NULL,
	"online" boolean DEFAULT true NOT NULL
);
