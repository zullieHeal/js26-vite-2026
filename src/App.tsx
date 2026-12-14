import { useState, type FormEvent } from "react"
import "./App.css"

function App() {
  const [familyName, setFamilyName] = useState("")
  const [givenName, setGivenName] = useState("")
  const [fullName, setFullName] = useState("")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFullName(`${familyName.trim()}${givenName.trim()}`)
  }

  return (
    <main className="name-app">
      <form className="name-form" onSubmit={handleSubmit}>
        <label htmlFor="family-name">姓</label>

        <input
          id="family-name"
          type="text"
          value={familyName}
          onChange={(event) => setFamilyName(event.target.value)}
          required
        />
        <br />
        <label htmlFor="given-name">名</label>
        <input
          id="given-name"
          type="text"
          value={givenName}
          onChange={(event) => setGivenName(event.target.value)}
          required
        />
        <br />
        <button type="submit">送信</button>
      </form>

      {fullName && (
        <p className="name-result" aria-live="polite">
          {fullName}
        </p>
      )}
    </main>
  )
}

export default App
