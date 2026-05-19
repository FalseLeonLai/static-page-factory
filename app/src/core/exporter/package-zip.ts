import JSZip from 'jszip'

export async function packageZip(
  files: { name: string; content: string }[],
): Promise<Blob> {
  const zip = new JSZip()

  for (const file of files) {
    zip.file(file.name, file.content)
  }

  return zip.generateAsync({ type: 'blob', compression: 'DEFLATE' })
}
