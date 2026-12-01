import { useId } from 'react'

const Panel = ({ title, children }) => {
  const headingId = useId()

  return (
    <section className="panel" aria-labelledby={headingId}>
      <h2 id={headingId}>{title}</h2>
      {children}
    </section>
  )
}

export default Panel
