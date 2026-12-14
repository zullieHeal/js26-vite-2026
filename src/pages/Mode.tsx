import { useParams } from "react-router"

export function Mode() {
  const { school } = useParams()

  return (
    <>
      <h1>ようこそ日本教育財団へ</h1>
      <p>学校: {school}</p>
    </>
  )
}
