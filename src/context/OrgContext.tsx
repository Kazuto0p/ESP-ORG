'use client';

import React, { createContext, useContext, useState } from 'react';

interface OrgContextType {
  orgName: string;
  setOrgName: (name: string) => void;
}

const OrgContext = createContext<OrgContextType>({
  orgName: 'NEXUS ELITE',
  setOrgName: () => {},
});

export function OrgProvider({
  children,
  initialOrgName,
}: {
  children: React.ReactNode;
  initialOrgName: string;
}) {
  const [orgName, setOrgName] = useState(initialOrgName);

  return (
    <OrgContext.Provider value={{ orgName, setOrgName }}>
      {children}
    </OrgContext.Provider>
  );
}

export function useOrg() {
  return useContext(OrgContext);
}
