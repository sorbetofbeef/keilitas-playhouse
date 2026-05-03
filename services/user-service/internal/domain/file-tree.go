package domain

type subtree struct {
	Parent   string
	Children []string
}

type FileTree struct {
	UserID     string
	Prefix     [3]string
	ContentDir *subtree
	ProfileDir *subtree
}

type TmpFileTree struct {
	Prefix     [3]string
	ContentDir [3]string
}

func NewTmpFileTree(userID string) *TmpFileTree {
	return &TmpFileTree{
		Prefix:     [3]string{"public", "tmp", userID},
		ContentDir: [3]string{"images", "videos", "avatars"},
	}
}

func NewFileTree(userID string) *FileTree {
	return &FileTree{
		Prefix: [3]string{"public", "users", userID},
		ContentDir: &subtree{
			Parent:   "content",
			Children: []string{"images", "videos"},
		},
		ProfileDir: &subtree{
			Parent:   "profile",
			Children: []string{"avatars", "albums", "favorites"},
		},
	}
}
