export type ServiceRequestStatus =
  | "new"
  | "reviewing"
  | "quoted"
  | "in_progress"
  | "completed"
  | "archived";

export interface ServiceRequestRecord {
  id: string;
  fullName: string;
  email: string;
  company: string;
  serviceType: string;
  budget: string;
  timeline: string;
  projectBrief: string;
  status: ServiceRequestStatus;
  adminNotes: string;
  createdAt: string;
  updatedAt: string;
}

const globalKey = "__karmolabs_service_requests__";

function getStore(): ServiceRequestRecord[] {
  const g = globalThis as unknown as Record<string, ServiceRequestRecord[] | undefined>;
  if (!g[globalKey]) {
    g[globalKey] = [
      {
        id: "sr-demo-001",
        fullName: "Demo Client (Local Preview)",
        email: "demo-client@example.com",
        company: "Acme Corp",
        serviceType: "architecture-audit",
        budget: "$1k – $5k",
        timeline: "2 – 3 weeks",
        projectBrief:
          "Need a Modular Monolith & PostgreSQL performance audit for our .NET Core + Angular portal.",
        status: "new",
        adminNotes: "",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      },
    ];
  }
  return g[globalKey]!;
}

export const serviceRequestsFallback = {
  list(status?: string): ServiceRequestRecord[] {
    const items = getStore();
    const filtered =
      status && status !== "all" ? items.filter((r) => r.status === status) : items;
    return [...filtered].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  },

  create(input: {
    fullName: string;
    email: string;
    company: string;
    serviceType: string;
    budget: string;
    timeline: string;
    projectBrief: string;
  }): ServiceRequestRecord {
    const now = new Date().toISOString();
    const record: ServiceRequestRecord = {
      id: `sr-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      ...input,
      status: "new",
      adminNotes: "",
      createdAt: now,
      updatedAt: now,
    };
    getStore().unshift(record);
    return record;
  },

  update(
    id: string,
    patch: { status?: ServiceRequestStatus; adminNotes?: string },
  ): ServiceRequestRecord | null {
    const items = getStore();
    const idx = items.findIndex((r) => r.id === id);
    if (idx < 0) return null;
    const current = items[idx];
    const updated: ServiceRequestRecord = {
      ...current,
      status: patch.status ?? current.status,
      adminNotes: patch.adminNotes ?? current.adminNotes,
      updatedAt: new Date().toISOString(),
    };
    items[idx] = updated;
    return updated;
  },
};
