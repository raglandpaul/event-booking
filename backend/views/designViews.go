package views

type UploadDesignRequest struct {
	Name      string `json:"name"`
	Type      string `json:"type"`
	Size      int64  `json:"size"`
	Path      string `json:"path"`
	ProjectID uint   `json:"project_id,omitempty"`
}

type UploadDesignResponse struct {
	ID        uint   `json:"id"`
	Name      string `json:"name"`
	Type      string `json:"type"`
	Size      int64  `json:"size"`
	Path      string `json:"path"`
	ProjectID uint   `json:"project_id,omitempty"`
	CreatedAt string `json:"created_at"`
}
