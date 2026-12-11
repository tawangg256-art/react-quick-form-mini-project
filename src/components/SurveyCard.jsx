import Icon from './Icon.jsx'
import { BRAND_GRADIENT } from '../styles/classNames.js'

export default function SurveyCard({ title, children }) {
  return (
    <section className="w-full max-w-md overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-lg">
      <header className={`p-5 ${BRAND_GRADIENT}`}>
        <h1 className="flex items-center gap-2 text-2xl font-bold">
          <Icon name="film" />
          {title}
        </h1>
      </header>
      <div className="px-5 py-6">{children}</div>
    </section>
  )
}
