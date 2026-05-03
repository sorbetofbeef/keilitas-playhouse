package contracts

type UserRole string

const (
	User    UserRole = "user"
	Guest   UserRole = "guest"
	Admin   UserRole = "admin"
	Creator UserRole = "creator"
)

type UserClaims struct{}
