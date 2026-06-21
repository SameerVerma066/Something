import fs from 'fs'
import path from 'path'
import UploadPhotosClient from './upload-photos-client'

const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.gif']

const titles = [
  'Our first picture',
  'Best memory',
  'A smile I love',
  'A perfect moment',
  'Forever vibe',
  'One more for us',
]

function getPhotos() {
  const picsDir = path.join(process.cwd(), 'public', 'pics')

  let filenames: string[] = []
  try {
    filenames = fs
      .readdirSync(picsDir)
      .filter((file) => IMAGE_EXTENSIONS.includes(path.extname(file).toLowerCase()))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  } catch {
    // public/pics doesn't exist yet — return empty list
    filenames = []
  }

  return filenames.map((file, index) => ({
    file: `/pics/${file}`,
    title: titles[index] ?? `Memory ${index + 1}`,
  }))
}

export default function UploadPhotosPage() {
  const photos = getPhotos()
  return <UploadPhotosClient photos={photos} />
}