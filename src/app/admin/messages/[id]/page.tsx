import { notFound } from 'next/navigation'
import { db } from '../../../../lib/store'

export default function MessageDetail({ params }: { params: { id: string } }) {
  const msg = db.messages.find((m: any) => m.id === params.id)
  if (!msg) return notFound()
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">訊息詳情</h1>
      <div className="bg-white/90 rounded-xl p-6 text-financeDeep space-y-3">
        <div>姓名：{msg.name}</div>
        <div>Email：{msg.email}</div>
        <div>IP：{msg.ip}</div>
        <div>時間：{new Date(msg.createdAt).toLocaleString('zh-TW')}</div>
        <div className="mt-2 whitespace-pre-wrap">{msg.message}</div>
      </div>
    </div>
  )
}