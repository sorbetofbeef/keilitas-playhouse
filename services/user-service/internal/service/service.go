// Package service
package service

import (
	"context"
	"fmt"
	"log"
	"strings"
	"time"

	"github.com/disintegration/imaging"
	"github.com/sorbetofbeef/keilitas-playhouse/services/user-service/internal/domain"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/cloud"
	"github.com/sorbetofbeef/keilitas-playhouse/shared/errors"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type service struct {
	cloud *cloud.Cloud
	repo  domain.UserRepo
}

func NewService(cloud *cloud.Cloud, repo domain.UserRepo) *service {
	return &service{
		cloud: cloud,
		repo:  repo,
	}
}

func (s *service) CreateUser(ctx context.Context, req *domain.CreateUserRequest) (*domain.UserModel, error) {
	user := &domain.UserModel{
		ID:        req.ID,
		Email:     req.Email,
		Username:  req.Username,
		AboutMe:   "Tell us what your're into...",
		CreatedAt: req.CreatedAt,
		UpdatedAt: req.UpdatedAt,
	}

	user, err := s.repo.InsertUser(ctx, user)
	if err != nil {
		return nil, errors.New(errors.Database, err, "s.repo.InsertUser")
	}
	fileTree := domain.NewFileTree(user.ID.Hex())
	localFileTree := domain.NewTmpFileTree(user.ID.Hex())
	if err := s.BuildFileTree(ctx, fileTree); err != nil {
		return nil, errors.New(errors.Internal, err, "s.BuildFileTree")
	}
	if err := s.BuildCloudTmpFileTree(ctx, localFileTree); err != nil {
		return nil, errors.New(errors.Internal, err, "s.BuildCloudTmpFileTree")
	}

	return user, nil
}

func (s *service) FetchAllUsers(ctx context.Context) ([]*domain.UserModel, error) {
	users, err := s.repo.SelectAllUsers(ctx)
	if err != nil {
		return nil, errors.New(errors.Database, err, "s.repo.SelectAllUsers")
	}
	return users, nil
}

func (s *service) FetchUserByID(ctx context.Context, id bson.ObjectID) (*domain.UserModel, error) {
	user, err := s.repo.SelectUserByID(ctx, id)
	if err != nil {
		return nil, errors.New(errors.Database, err, "s.repo.SelectUserByID")
	}
	return user, nil
}

func (s *service) FetchUserByEmail(ctx context.Context, email string) (*domain.UserModel, error) {
	user, err := s.repo.SelectUserByEmail(ctx, email)
	if err != nil {
		return nil, errors.New(errors.Database, err, "s.repo.SelectUserByEmail")
	}

	return user, nil
}

func (s *service) UpdateUser(ctx context.Context, user *domain.UserModel) (*domain.UpdateUserResponse, error) {
	user.UpdatedAt = bson.NewDateTimeFromTime(time.Now())

	var res domain.UpdateUserResponse
	if user.AvatarConfig != nil {
		format, err := imaging.FormatFromFilename(user.AvatarConfig.Filename)
		if err != nil {
			return nil, errors.New(errors.Encoding, err, "imaging.FormatFromFilename")
		}

		url := s.cloud.SignMediaUploadURL(ctx, user.ID.Hex(), user.AvatarConfig.Filename, format.String(), cloud.AVATAR)
		if url == "" {
			return nil, errors.New(errors.API, err, "s.cloud.SignImageUploadURL")
		}

		res.UploadURL = url
	}

	user, err := s.repo.UpdateUser(ctx, user)
	if err != nil {
		return nil, errors.New(errors.API, err, "s.repoe.UpdateUser")
	}

	res.User = user

	return &res, nil
}

func (s *service) UpdateProcessedAvatar(ctx context.Context, config *domain.AvatarConfig) (*domain.UserModel, error) {
	user, err := s.repo.UpdateUserAvatar(ctx, config)
	if err != nil {
		return nil, err
	}

	return user, nil
}

func (s *service) BuildFileTree(ctx context.Context, tree *domain.FileTree) error {
	images := [6]string{tree.Prefix[0], tree.Prefix[1], tree.Prefix[2], tree.ContentDir.Parent, tree.ContentDir.Children[0]}
	videos := [6]string{tree.Prefix[0], tree.Prefix[1], tree.Prefix[2], tree.ContentDir.Parent, tree.ContentDir.Children[1]}
	avatars := [6]string{tree.Prefix[0], tree.Prefix[1], tree.Prefix[2], tree.ProfileDir.Parent, tree.ProfileDir.Children[0]}
	albums := [6]string{tree.Prefix[0], tree.Prefix[1], tree.Prefix[2], tree.ProfileDir.Parent, tree.ProfileDir.Children[1]}
	favorites := [6]string{tree.Prefix[0], tree.Prefix[1], tree.Prefix[2], tree.ProfileDir.Parent, tree.ProfileDir.Children[2]}

	imagePath := strings.Join(images[:], "/")
	videoPath := strings.Join(videos[:], "/")
	avatarPath := strings.Join(avatars[:], "/")
	albumPath := strings.Join(albums[:], "/")
	favoritePath := strings.Join(favorites[:], "/")
	paths := [5]string{imagePath, videoPath, avatarPath, albumPath, favoritePath}
	for _, path := range paths {
		log.Printf("Creating cloud user directories: %s", path)
		if err := s.cloud.CreateFolder(ctx, path); err != nil {
			return err
		}

	}
	return nil
}

func (s *service) BuildCloudTmpFileTree(ctx context.Context, tree *domain.TmpFileTree) error {
	images := [4]string{tree.Prefix[0], tree.Prefix[1], tree.Prefix[2], tree.ContentDir[0]}
	videos := [4]string{tree.Prefix[0], tree.Prefix[1], tree.Prefix[2], tree.ContentDir[1]}
	avatars := [4]string{tree.Prefix[0], tree.Prefix[1], tree.Prefix[2], tree.ContentDir[2]}

	imagePath := strings.Join(images[:], "/")
	videoPath := strings.Join(videos[:], "/")
	avatarPath := strings.Join(avatars[:], "/")
	for _, path := range [3]string{imagePath, videoPath, avatarPath} {
		log.Printf("Creating cloud tmp directories: %s", path)
		if err := s.cloud.CreateFolder(ctx, path); err != nil {
			return fmt.Errorf("s.cloud.CreateFolder: %v", err)
		}
	}
	return nil
}
