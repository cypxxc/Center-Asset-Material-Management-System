import '../../tests/setup/dom'
import test from 'node:test'
import assert from 'node:assert/strict'
import React from 'react'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { DashboardDisbursementChartClient } from './dashboard-disbursement-chart-client'
import type { CompletedDisbursementSummary } from '@/features/reports/completed-disbursement-series'

Object.assign(globalThis, {
  getComputedStyle: window.getComputedStyle.bind(window),
  MutationObserver: window.MutationObserver,
  Element: window.Element,
  Event: window.Event,
  CustomEvent: window.CustomEvent,
  HTMLInputElement: window.HTMLInputElement,
  NodeFilter: window.NodeFilter,
  Node: window.Node,
})

const summary: CompletedDisbursementSummary = { asOf: '2026-11-17', unrecordedHandoverCount: 2,
  months: [{ year: 2025, month: 10, borrowed: 3, issued: 2 }, { year: 2026, month: 10, borrowed: 1, issued: 4 }] }

function assertTotalCount(count: number) {
  const expectedText = `${count} ครั้ง`
  assert.ok(
    screen.getByText((_, element) => {
      return (
        element?.tagName.toLowerCase() === 'span' &&

        element.textContent?.replace(/\s+/g, ' ').trim() === expectedText
      )
    })
  )
}

test('chart filters update totals, accessible bars, and the monthly table together', () => {
  render(React.createElement(DashboardDisbursementChartClient, { summary }))
  assert.ok(screen.getByRole('heading', { name: 'ยอดรวมการยืมและเบิกที่สำเร็จ' }))
  assert.equal((screen.getByLabelText('เลือกปีของการยืมและเบิก', { selector: 'select' }) as HTMLSelectElement).value, '')
  fireEvent.change(screen.getByLabelText('เลือกปีของการยืมและเบิก', { selector: 'select' }), { target: { value: '' } })
  assertTotalCount(10)
  assert.equal(screen.getAllByRole('img', { name: /ครั้ง/ }).length, 2)
  assert.ok(screen.getByRole('img', { name: 'ปีปฏิทิน 2568: ยืม 3 ครั้ง · เบิก 2 ครั้ง · รวม 5 ครั้ง' }))
  assert.ok(within(screen.getByRole('table')).getByRole('columnheader', { name: 'ปี' }))
  assert.ok(screen.getByText(/ยังไม่มีวันที่ส่งมอบจริง 2 รายการ/))
  assert.ok(screen.getByText(/กราฟใช้วันที่อนุมัติแทนเมื่อมีข้อมูล/))
  fireEvent.change(screen.getByLabelText('เลือกประเภทปีของการยืมและเบิก', { selector: 'select' }), { target: { value: 'fiscal' } })
  fireEvent.change(screen.getByLabelText('เลือกปีของการยืมและเบิก', { selector: 'select' }), { target: { value: '2026' } })
  assertTotalCount(5)
  const bar = screen.getByRole('img', { name: 'ตุลาคม 2568: ยืม 3 ครั้ง · เบิก 2 ครั้ง · รวม 5 ครั้ง' })
  fireEvent.focus(bar)
  assert.ok(screen.getAllByText('ตุลาคม 2568: ยืม 3 ครั้ง · เบิก 2 ครั้ง · รวม 5 ครั้ง').length > 0)
  fireEvent.click(screen.getByText('ดูตารางข้อมูล'))
  const table = screen.getByRole('table')
  assert.ok(within(table).getByRole('row', { name: 'ตุลาคม 2568 3 2 5' }))
  assert.ok(within(table).getByRole('row', { name: 'รวม 3 2 5' }))
})

test('opens all years by default even when activity only exists in a past year', async () => {
  render(React.createElement(DashboardDisbursementChartClient, { summary: { ...summary,
    months: [{ year: 2024, month: 9, borrowed: 2, issued: 1 }] } }))
  assert.equal((screen.getByLabelText('เลือกปีของการยืมและเบิก', { selector: 'select' }) as HTMLSelectElement).value, '')
  assert.ok(await screen.findByRole('button', { name: /ทุกปี/ }))
  assertTotalCount(3)
  assert.equal(screen.getAllByRole('img', { name: /ครั้ง/ }).length, 1)
})

test('empty chart explains the absence of successful transactions', () => {
  render(React.createElement(DashboardDisbursementChartClient, { summary: { ...summary, months: [], unrecordedHandoverCount: 0 } }))
  assertTotalCount(0)
  assert.ok(screen.getByText('ยังไม่มีรายการยืมหรือเบิกที่สำเร็จในช่วงนี้'))
  assert.equal(screen.queryByRole('group', { name: /กราฟแท่งซ้อน/ }), null)
})

test('visible year dropdown switches between annual totals and monthly detail', async () => {
  render(React.createElement(DashboardDisbursementChartClient, { summary }))
  assert.ok(await screen.findByRole('button', { name: /ทุกปี/ }))
  fireEvent.change(screen.getByLabelText('เลือกปีของการยืมและเบิก', { selector: 'select' }), { target: { value: '2026' } })
  const yearButton = await screen.findByRole('button', { name: /2569/ })
  fireEvent.keyDown(yearButton, { key: 'Enter', code: 'Enter' })
  fireEvent.click(await screen.findByRole('menuitemradio', { name: /ทุกปี/ }))
  assert.ok(await screen.findByRole('button', { name: /ทุกปี/ }))
  assert.equal(screen.getAllByRole('img', { name: /ครั้ง/ }).length, 2)
  assertTotalCount(10)
  fireEvent.keyDown(await screen.findByRole('button', { name: /ทุกปี/ }), { key: 'Enter', code: 'Enter' })
  fireEvent.click(await screen.findByRole('menuitemradio', { name: /2568/ }))
  assert.ok(await screen.findByRole('button', { name: /2568/ }))
  assert.equal(screen.getAllByRole('img', { name: /ครั้ง/ }).length, 12)
  assertTotalCount(5)
})

test('switching to fiscal years selects an available year instead of retaining an empty calendar year', () => {
  render(React.createElement(DashboardDisbursementChartClient, { summary: { ...summary,
    months: [{ year: 2026, month: 10, borrowed: 1, issued: 4 }] } }))
  fireEvent.change(screen.getByLabelText('เลือกปีของการยืมและเบิก', { selector: 'select' }), { target: { value: '2026' } })
  fireEvent.change(screen.getByLabelText('เลือกประเภทปีของการยืมและเบิก', { selector: 'select' }), { target: { value: 'fiscal' } })
  assert.equal((screen.getByLabelText('เลือกปีของการยืมและเบิก', { selector: 'select' }) as HTMLSelectElement).value, '2027')
  assertTotalCount(5)
})
