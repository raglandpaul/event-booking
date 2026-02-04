package views

type PreviewCodeRequest struct {
	GenerationID uint `json:"generation_id"`
}

type PreviewCodeResponse struct {
	ID         uint   `json:"id"`
	InputType  string `json:"input_type"`
	InputData  string `json:"input_data"`
	OutputCode string `json:"output_code"`
	Framework  string `json:"framework"`
	Language   string `json:"language"`
	Status     string `json:"status"`
	CreatedAt  string `json:"created_at"`
}
