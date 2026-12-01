/* eslint-env mocha */

const expect = require('chai').expect
const { parseAttributeList, pickAttributes } = require('../lib/components/services/user-info/attributes')

describe('Profile attributes for membership rules', () => {
  const profile = {
    email: 'someone@example.com',
    job_title: 'Engineer London',
    groups: ['a', 'b'],
    user_metadata: { department: 'Platform' }
  }

  it('parses a comma separated list', () => {
    expect(parseAttributeList(' job_title, groups ,')).to.eql(['job_title', 'groups'])
    expect(parseAttributeList(undefined)).to.eql([])
    expect(parseAttributeList(['job_title'])).to.eql(['job_title'])
  })

  it('picks only the configured attributes', () => {
    expect(pickAttributes(profile, ['job_title', 'groups'])).to.eql({ job_title: 'Engineer London', groups: ['a', 'b'] })
  })

  it('reaches into nested objects with dotted names', () => {
    expect(pickAttributes(profile, ['user_metadata.department'])).to.eql({ 'user_metadata.department': 'Platform' })
  })

  it('leaves out missing attributes', () => {
    expect(pickAttributes(profile, ['department'])).to.eql({})
  })

  it('exposes nothing unless configured', () => {
    expect(pickAttributes(profile, [])).to.eql({})
  })
})
