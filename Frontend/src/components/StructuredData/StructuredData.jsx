import { Helmet } from 'react-helmet'

/**
 * Emits route-specific Schema.org JSON-LD structured data into <head>.
 */
const StructuredData = ({ data }) => {
  if (!data) return null

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(data)}</script>
    </Helmet>
  )
}

export default StructuredData
