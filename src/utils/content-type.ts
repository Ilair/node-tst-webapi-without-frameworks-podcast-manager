export enum ContentType {
  // JSON e variantes
  JSON = "application/json",
  JSON_UTF8 = "application/json; charset=utf-8",

  // XML
  XML = "application/xml",
  TEXT_XML = "text/xml",

  // Texto
  TEXT = "text/plain",
  HTML = "text/html",
  CSV = "text/csv",

  // Formulários
  FORM_URLENCODED = "application/x-www-form-urlencoded",
  FORM_DATA = "multipart/form-data",

  // Arquivos
  PDF = "application/pdf",
  ZIP = "application/zip",
  OCTET_STREAM = "application/octet-stream", // binário genérico

  // Imagens
  JPEG = "image/jpeg",
  PNG = "image/png",
  GIF = "image/gif",
  WEBP = "image/webp",
  SVG = "image/svg+xml",

  // Áudio e Vídeo
  MP3 = "audio/mpeg",
  MP4 = "video/mp4",
  MPEG = "video/mpeg",
  WEBM = "video/webm",
}
