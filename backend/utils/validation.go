package utils

import (
	"regexp"
	"strings"
)

func IsValidEmail(email string) bool {
	emailRegex := regexp.MustCompile(`^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$`)
	return emailRegex.MatchString(strings.TrimSpace(email))
}

func IsValidPassword(password string) bool {
	return len(password) >= 8
}

func SanitizeString(input string) string {
	input = strings.TrimSpace(input)
	input = regexp.MustCompile(`\s+`).ReplaceAllString(input, " ")
	return input
}

func ContainsOnlyLetters(input string) bool {
	matched, _ := regexp.MatchString(`^[a-zA-Z\s]+$`, input)
	return matched
}

func ContainsOnlyNumbers(input string) bool {
	matched, _ := regexp.MatchString(`^[0-9]+$`, input)
	return matched
}

func IsValidPhoneNumber(phone string) bool {
	phoneRegex := regexp.MustCompile(`^\+?[1-9]\d{1,14}$`)
	return phoneRegex.MatchString(strings.TrimSpace(phone))
}
