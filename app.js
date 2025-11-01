import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'
const SUPABASE_URL = "https://bozipnxzfjcqwdxstjid.supabase.co"
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJvemlwbnh6ZmpjcXdkeHN0amlkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE5NzUwMjAsImV4cCI6MjA3NzU1MTAyMH0.Y0rjkmye5YIdkO0D8SuJoJUAqvQPQk2BNT7mQ9xArCg"

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
const bucketName = "images"

const fileInput = document.getElementById("fileInput")
const uploadBtn = document.getElementById("uploadBtn")
const statusEl = document.getElementById("status")

uploadBtn.addEventListener("click", async () => {
  const files = fileInput.files
  if (!files.length) {
    statusEl.textContent = "Будь ласка, оберіть фото"
    return
  }
  statusEl.textContent = "⏳ Завантаження..."

  for (const file of files) {
    const filePath = `public/${Date.now()}_${file.name}`

    const { error } = await supabase.storage.from(bucketName).upload(filePath, file)
    if (error) {
      console.error(error)
      statusEl.textContent = "!!Помилка: " + error.message
      return
    }
  }
  statusEl.textContent = "✅ Фото завантажено!"
  fileInput.value = ""
  loadGallery()
})



