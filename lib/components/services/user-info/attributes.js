function parseAttributeList (list) {
  if (Array.isArray(list)) return list
  return (list || '').split(',').map(a => a.trim()).filter(a => a)
} // parseAttributeList

// Picks named attributes from an Auth0 profile; dotted names reach into nested objects (user_metadata.department)
function pickAttributes (profile, names) {
  const picked = {}
  for (const name of names) {
    const value = name.split('.').reduce((obj, key) => (obj == null ? undefined : obj[key]), profile)
    if (value !== undefined) picked[name] = value
  }
  return picked
} // pickAttributes

module.exports = { parseAttributeList, pickAttributes }
