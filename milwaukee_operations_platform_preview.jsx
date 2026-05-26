import { useState } from 'react'

export default function MilwaukeeOperationsPlatform() {
  const [selectedMenu, setSelectedMenu] = useState('dashboard')

  const notices = [
    {
      title: 'CRM 구조도 업데이트 완료',
      date: '2026-05-26',
    },
    {
      title: '응대 매뉴얼 신규 등록',
      date: '2026-05-25',
    },
  ]

  const quickMenus = [
    '기술노트',
    '교육자료',
    '응대매뉴얼',
    '구조도',
    '운영관리',
  ]

  return (
    <div className="min-h-screen bg-black text-white flex">
      {/* Sidebar */}
      <aside className="w-72 bg-zinc-950 border-r border-red-900 p-6 hidden lg:flex flex-col">
        <div className="mb-10">
          <h1 className="text-3xl font-black text-red-600 tracking-wider">
            MOP
          </h1>

          <p className="text-gray-500 text-sm mt-1">
            Milwaukee Operations Platform
          </p>
        </div>

        <nav className="space-y-3">
          {quickMenus.map((menu) => (
            <button
              key={menu}
              onClick={() => setSelectedMenu(menu)}
              className={`w-full text-left px-4 py-3 rounded-xl transition ${
                selectedMenu === menu
                  ? 'bg-red-700 text-white'
                  : 'bg-zinc-900 hover:bg-zinc-800 text-gray-300'
              }`}
            >
              {menu}
            </button>
          ))}
        </nav>

        <div className="mt-auto border-t border-zinc-800 pt-5">
          <p className="text-xs text-gray-500">
            Milwaukee Internal System
          </p>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 p-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold">
              운영 대시보드
            </h2>

            <p className="text-gray-500 mt-1">
              팀 운영 현황 및 자료 관리
            </p>
          </div>

          <div className="flex gap-3 flex-wrap">
            <button className="bg-red-700 hover:bg-red-600 transition px-5 py-3 rounded-xl font-semibold">
              자료 업로드
            </button>

            <button className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 transition px-5 py-3 rounded-xl font-semibold">
              공지 등록
            </button>
          </div>
        </div>

        {/* KPI */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
            <p className="text-gray-400 text-sm">
              등록 기술노트
            </p>

            <h2 className="text-4xl font-bold mt-2 text-red-500">
              214
            </h2>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
            <p className="text-gray-400 text-sm">
              교육자료
            </p>

            <h2 className="text-4xl font-bold mt-2 text-yellow-400">
              52
            </h2>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
            <p className="text-gray-400 text-sm">
              응대 매뉴얼
            </p>

            <h2 className="text-4xl font-bold mt-2 text-green-400">
              38
            </h2>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
            <p className="text-gray-400 text-sm">
              오늘 업데이트
            </p>

            <h2 className="text-4xl font-bold mt-2 text-blue-400">
              12
            </h2>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Left */}
          <div className="xl:col-span-2 space-y-6">
            {/* Search */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
              <div className="flex flex-col lg:flex-row gap-4">
                <input
                  placeholder="기술노트 / 응대매뉴얼 검색"
                  className="flex-1 bg-black border border-zinc-700 rounded-xl px-4 py-3 outline-none focus:border-red-600"
                />

                <button className="bg-red-700 hover:bg-red-600 px-5 py-3 rounded-xl font-semibold">
                  검색
                </button>
              </div>
            </div>

            {/* Response Manual */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h3 className="text-xl font-bold text-red-500">
                    응대 매뉴얼
                  </h3>

                  <p className="text-gray-500 text-sm mt-1">
                    자주 사용하는 응대 흐름
                  </p>
                </div>

                <button className="text-sm text-gray-400 hover:text-white">
                  전체보기
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-black border border-zinc-800 rounded-xl p-4 hover:border-red-700 transition cursor-pointer">
                  <p className="text-red-400 text-sm font-semibold">
                    수리 접수
                  </p>

                  <h4 className="font-bold mt-2">
                    배터리 불량 응대 흐름
                  </h4>

                  <p className="text-sm text-gray-500 mt-3">
                    접수 → 증상 확인 → 보증 확인 → 안내
                  </p>
                </div>

                <div className="bg-black border border-zinc-800 rounded-xl p-4 hover:border-red-700 transition cursor-pointer">
                  <p className="text-yellow-400 text-sm font-semibold">
                    CRM
                  </p>

                  <h4 className="font-bold mt-2">
                    케이스 마감 절차
                  </h4>

                  <p className="text-sm text-gray-500 mt-3">
                    사용부품 → 확인 → 마감 → 검증
                  </p>
                </div>
              </div>
            </div>

            {/* Structure */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
              <h3 className="text-xl font-bold text-red-500 mb-4">
                구조도 및 자리번호
              </h3>

              <div className="bg-black border border-zinc-800 rounded-xl p-6 text-center text-gray-500">
                구조도 이미지 및 자리번호 연동 영역
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="space-y-6">
            {/* Notice */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
              <h3 className="text-xl font-bold text-red-500 mb-4">
                공지사항
              </h3>

              <div className="space-y-4">
                {notices.map((notice, index) => (
                  <div
                    key={index}
                    className="border-b border-zinc-800 pb-3"
                  >
                    <p className="font-medium">
                      {notice.title}
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                      {notice.date}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Updates */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
              <h3 className="text-xl font-bold text-red-500 mb-4">
                최근 업데이트
              </h3>

              <div className="space-y-3">
                <div className="bg-black border border-zinc-800 rounded-xl p-4">
                  <p className="font-semibold">
                    교육자료 업로드
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    M18 신제품 대응자료
                  </p>
                </div>

                <div className="bg-black border border-zinc-800 rounded-xl p-4">
                  <p className="font-semibold">
                    기술노트 추가
                  </p>

                  <p className="text-sm text-gray-500 mt-1">
                    충전기 에러코드 정리
                  </p>
                </div>
              </div>
            </div>

            {/* Memo */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
              <h3 className="text-xl font-bold text-red-500 mb-4">
                운영 메모
              </h3>

              <textarea
                placeholder="운영 메모 작성"
                className="w-full h-40 bg-black border border-zinc-700 rounded-xl p-4 outline-none focus:border-red-600 resize-none"
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
