import { Container } from './styles'

import { FiLoader } from 'react-icons/fi'

export function Button({ title, loading = false , ...rest}) {
  return (
    <Container 
    type="button"
    disabled={loading}
    {...rest}
    >
      {loading ? <FiLoader className='spin' /> : title}
    </Container>
  )
}