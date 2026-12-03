"use client";

import React, { useMemo, useState } from "react";

export interface MemberRecord {
  serial: number;
  name: string;
  nickname: string;
  membershipId: string;
  address: string;
  mobiles: string[];
  sector: string;
  isClubMember?: boolean;
}

const ALL_SECTORS = [
  "قاعدة بيانات أعضاء النادي",
  "قطاع التليفزيون",
  "قطاع الإذاعة",
  "قطاع الهندسة الإذاعية",
  "قطاع الإنتاج",
  "مجلة الإذاعة والتليفزيون",
  "قطاع الأخبار",
  "صوت القاهرة",
  "المعاشات",
  "قطاع الأمن",
  "القطاع الاقتصادي",
  "المجلس الأعلى",
  "القنوات المتخصصة",
  "القنوات الإقليمية",
  "رئاسة الاتحاد",
  "الأمانة العامة",
] as const;

const INITIAL_MEMBERS: MemberRecord[] = [
  {
    serial: 1,
    name: "أحمد محمد جاد أحمد",
    nickname: "أحمد جاد",
    membershipId: "17114",
    address: "يرجى استكمال العنوان",
    mobiles: ["01005111050", "01029955635", "01157060640"],
    sector: "قطاع التليفزيون",
    isClubMember: true,
  },
];

export default function MembersDatabaseSection() {
  const [activeTab, setActiveTab] = useState<string>("قاعدة بيانات أعضاء النادي");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredMembers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return INITIAL_MEMBERS.filter((member) => {
      const matchesTab =
        activeTab === "قاعدة بيانات أعضاء النادي"
          ? Boolean(member.isClubMember)
          : member.sector === activeTab;

      if (!matchesTab) return false;
      if (!q) return true;

      return (
        member.name.toLowerCase().includes(q) ||
        member.nickname.toLowerCase().includes(q) ||
        member.membershipId.toLowerCase().includes(q) ||
        member.address.toLowerCase().includes(q) ||
        member.mobiles.some((m) => m.includes(q))
      );
    });
  }, [activeTab, searchQuery]);

  return (
    <section id="members-database" className="section members-db-section">
      <div className="section-heading">
        <div>
          <span className="kicker">السجل التنظيمي للأعضاء</span>
          <h2>
            قاعدة بيانات <em>أعضاء</em>
          </h2>
        </div>
        <p>
          بيانات منظمة لأعضاء النادي وقطاعات الهيئة الوطنية للإعلام بدءاً من
          قطاع التليفزيون، مع عرض متجاوب للموبايل والكمبيوتر.
        </p>
      </div>

      <div
        className="members-db-tabs"
        role="tablist"
        aria-label="تصنيف قاعدة بيانات الأعضاء"
      >
        {ALL_SECTORS.map((sector) => {
          const isActive = activeTab === sector;
          return (
            <button
              key={sector}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`members-db-tab ${isActive ? "is-active" : ""}`}
              onClick={() => setActiveTab(sector)}
            >
              {sector}
            </button>
          );
        })}
      </div>

      <div className="members-db-toolbar">
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="ابحث بالاسم، اسم الشهرة، رقم العضوية، العنوان، أو الموبايل..."
          aria-label="بحث في قاعدة بيانات الأعضاء"
          className="members-db-search"
        />
        <span className="members-db-count">
          عدد السجلات: <strong>{filteredMembers.length}</strong>
        </span>
      </div>

      {filteredMembers.length === 0 ? (
        <div className="members-db-empty">
          <p>لا توجد بيانات مسجلة في «{activeTab}» حتى الآن.</p>
          <span>أرسل بيانات الأعضاء لإضافتهم في هذا التصنيف.</span>
        </div>
      ) : (
        <>
          <div className="members-db-table-wrap">
            <table className="members-db-table">
              <thead>
                <tr>
                  <th>م</th>
                  <th>الاسم</th>
                  <th>اسم الشهرة</th>
                  <th>رقم العضوية</th>
                  <th>العنوان</th>
                  <th>موبايل</th>
                </tr>
              </thead>
              <tbody>
                {filteredMembers.map((member, index) => (
                  <tr key={`${member.membershipId}-${member.serial}`}>
                    <td>{index + 1}</td>
                    <td>{member.name}</td>
                    <td>{member.nickname || "—"}</td>
                    <td dir="ltr">{member.membershipId}</td>
                    <td>{member.address}</td>
                    <td dir="ltr">
                      <div className="members-db-mobiles">
                        {member.mobiles.map((phone) => (
                          <a key={phone} href={`tel:${phone}`}>
                            {phone}
                          </a>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="members-db-cards">
            {filteredMembers.map((member, index) => (
              <article
                key={`card-${member.membershipId}-${member.serial}`}
                className="members-db-card"
              >
                <div className="members-db-card-top">
                  <span className="members-db-serial">م: {index + 1}</span>
                  <span className="members-db-sector-badge">{member.sector}</span>
                </div>

                <h3>{member.name}</h3>
                {member.nickname && (
                  <p className="members-db-nickname">
                    اسم الشهرة: <strong>{member.nickname}</strong>
                  </p>
                )}

                <dl className="members-db-meta">
                  <div>
                    <dt>رقم العضوية</dt>
                    <dd dir="ltr">{member.membershipId}</dd>
                  </div>
                  <div>
                    <dt>العنوان</dt>
                    <dd>{member.address}</dd>
                  </div>
                  <div>
                    <dt>موبايل</dt>
                    <dd dir="ltr" className="members-db-mobiles">
                      {member.mobiles.map((phone) => (
                        <a key={phone} href={`tel:${phone}`}>
                          {phone}
                        </a>
                      ))}
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
