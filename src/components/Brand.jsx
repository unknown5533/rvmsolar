import { Link } from 'react-router-dom'

export default function Brand() {
  return <Link className="brand" to="/" aria-label="RVM Renewable Energy home"><span className="brand-symbol" aria-hidden="true"><i /><i /><i /><b /></span><span className="brand-wordmark">RVM <span>RENEWABLE</span><small>ENERGY PRIVATE LIMITED</small></span></Link>
}
