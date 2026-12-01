import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { ExportError, kindOf, readExport, toCsv, usernamesFromHtml, usernamesFromJson } from './parse'
import { distanceFor, layout, overlapArea } from './venn'

const fixture = (name: string) => new File([readFileSync(new URL(`./fixtures/${name}`, import.meta.url))], name)

describe('kindOf', () => {
  it('matches only the follower/following lists', () => {
    expect(kindOf('connections/followers_and_following/following.json')).toBe('following')
    expect(kindOf('a/followers_12.html')).toBe('followers')
    expect(kindOf('followers.json')).toBe('followers')
    expect(kindOf('a/following_hashtags.json')).toBeNull()
    expect(kindOf('a/pending_follow_requests.json')).toBeNull()
  })
})

describe('usernames', () => {
  it('reads title, then value, then href, lowercased', () => {
    const json = JSON.stringify([
      { title: 'Zed', string_list_data: [] },
      { title: '', string_list_data: [{ value: 'yan' }] },
      { title: '', string_list_data: [{ href: 'https://www.instagram.com/_u/xi?x=1' }] },
      { title: '', string_list_data: [] },
    ])
    expect(usernamesFromJson(json)).toEqual(['zed', 'yan', 'xi'])
  })

  it('reads the HTML export links', () => {
    const html = '<a href="https://www.instagram.com/alice">alice</a><a href="https://www.instagram.com/_u/bo.b_1">bo.b_1</a>'
    expect(usernamesFromHtml(html)).toEqual(['alice', 'bo.b_1'])
  })
})

describe('readExport', () => {
  for (const zip of ['export.zip', 'export64.zip']) {
    it(`compares the lists inside ${zip}`, async () => {
      const r = await readExport([fixture(zip)])
      expect(r).toEqual({
        notFollowingBack: ['carol'],
        fans: ['dave'],
        mutuals: ['alice', 'bob'],
        following: 3,
        followers: 3,
      })
      expect(toCsv(r)).toBe('username,category\ncarol,not following you back\ndave,you don\'t follow back\nalice,mutual\nbob,mutual\n')
    })
  }

  it('accepts loose files', async () => {
    const following = new File(['{"relationships_following":[{"title":"a"},{"title":"b"}]}'], 'following.json')
    const followers = new File(['[{"string_list_data":[{"value":"b"}]}]'], 'followers_1.json')
    const r = await readExport([following, followers])
    expect(r.notFollowingBack).toEqual(['a'])
    expect(r.mutuals).toEqual(['b'])
  })

  it('explains what is missing', async () => {
    await expect(readExport([new File(['{}'], 'likes.json')])).rejects.toThrow(ExportError)
    await expect(readExport([new File(['[]'], 'followers_1.json')])).rejects.toThrow(/following\.json/)
    await expect(readExport([new File(['nope'], 'export.zip')])).rejects.toThrow(/ZIP/)
  })
})

describe('venn', () => {
  it('finds the distance that produces the target overlap', () => {
    const d = distanceFor(10, 7, 50)
    expect(overlapArea(10, 7, d)).toBeCloseTo(50, 4)
  })

  it('keeps circle areas proportional and fits the box', () => {
    const { a, b } = layout(400, 100, 80, 400, 300)
    expect((a.r / b.r) ** 2).toBeCloseTo(4, 6)
    for (const c of [a, b]) {
      expect(c.cx - c.r).toBeGreaterThanOrEqual(7.99)
      expect(c.cx + c.r).toBeLessThanOrEqual(392.01)
      expect(2 * c.r).toBeLessThanOrEqual(284.01)
    }
  })

  it('separates circles with no mutuals and nests a subset', () => {
    const apart = layout(50, 50, 0, 400, 300)
    expect(apart.b.cx - apart.a.cx).toBeGreaterThan(apart.a.r + apart.b.r)
    const nested = layout(100, 40, 40, 400, 300)
    expect(Math.abs(nested.b.cx - nested.a.cx)).toBeLessThanOrEqual(nested.a.r - nested.b.r + 1e-6)
  })
})
