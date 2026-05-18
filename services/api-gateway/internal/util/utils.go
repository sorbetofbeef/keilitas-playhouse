package util

func CreateEmptyMap[T any](values map[string]*T) map[string]*T {
	protoMap := make(map[string]*T, len(values))
	for k, v := range values {
		protoMap[k] = v
	}
	return protoMap
}
