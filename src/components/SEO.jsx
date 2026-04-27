import { useEffect } from 'react'
import PropTypes from 'prop-types'

export default function SEO({ title, description }) {
  useEffect(() => {
    document.title = title

    const ensureMeta = (name) => {
      let tag = document.querySelector(`meta[name="${name}"]`)
      if (!tag) {
        tag = document.createElement('meta')
        tag.setAttribute('name', name)
        document.head.appendChild(tag)
      }
      return tag
    }

    ensureMeta('description').setAttribute('content', description)
    ensureMeta('theme-color').setAttribute('content', '#0f0f12')
  }, [description, title])

  return null
}

SEO.propTypes = {
  title: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
}
