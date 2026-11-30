import { Preloader3D } from './preloader-3d'

export function PageLoading() {
  return (
    <div className="grid h-full min-h-32 w-full flex-1 place-items-center p-4">
      <Preloader3D />
    </div>
  )
}
