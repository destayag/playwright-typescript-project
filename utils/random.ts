export const randomPhone = (): string =>
  `021${Math.floor(1000000 + Math.random() * 9000000)}`;

export const randomEmail = (): string => `des.qatask+${Date.now()}@gmail.com`;

export const randomUsername = (): string =>
  `JohnDoeQA${Math.floor(1000 + Math.random() * 9000)}`;
