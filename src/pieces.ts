const folderOf = (path: string) => path.split('/').at(-2)

export const piecesOf = <Id extends string, Piece>(ids: Id[], files: Record<string, Piece>, usual?: Piece): Record<Id, Piece> => {
  const pieces = Object.fromEntries(Object.entries(files).map(([path, piece]) => [folderOf(path), piece]))
  const missing = ids.filter((id) => !pieces[id])
  if (missing.length && !usual) throw new Error(`${missing.join(', ')} should have a file like ${Object.keys(files)[0]}`)
  return Object.fromEntries(ids.map((id) => [id, pieces[id] ?? usual])) as Record<Id, Piece>
}
