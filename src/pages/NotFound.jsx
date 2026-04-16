import NotFoundImg from "../assets/images/error.svg"

export default function NotFound() {
  return (
    <div className="flex items-center justify-center min-h-screen py-11">
      <img src={NotFoundImg} className="w-10/12 max-w-lg" alt="404 Not Found" />
    </div>
  )
}
