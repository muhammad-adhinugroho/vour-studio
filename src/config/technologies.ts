export type Technology = {
  name: string;
  logo: string;
  verified: boolean;
};

// Tandai verified hanya setelah pemilik mengonfirmasi teknologi dan logonya.
export const technologies: readonly Technology[] = [];
