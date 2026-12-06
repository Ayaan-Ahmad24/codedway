import { APIError } from 'payload'

type MediaItem = {
  rightsConfirmed?: boolean | null
}

type PublicationData = {
  _status?: 'draft' | 'published' | null
  media?: MediaItem[] | null
}

export function assertApprovedMedia(data: PublicationData, label: string) {
  if (data._status !== 'published') return
  if (data.media?.some((item) => item.rightsConfirmed !== true)) {
    throw new APIError(`Every ${label} media asset must have publication rights confirmed.`, 400)
  }
}

export function nextPublicationData<T extends PublicationData>(
  data: Partial<T>,
  originalDoc?: T,
): T {
  return {
    ...originalDoc,
    ...data,
  } as T
}

