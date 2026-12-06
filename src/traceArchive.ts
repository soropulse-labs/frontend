export const traceEvidenceUrl =
  'https://github.com/soropulse-labs/backend/blob/d913d696743c5b2663e441adfb305830c21c674c/docs/BUILD_STATUS.md';

type ArchivedReservation = {
  readonly reservation: number;
  readonly transactionHash: string;
  readonly ledger: number;
  readonly eventId: string;
};

// Both deliveries in this smoke test were acknowledged with HTTP 202.
// The report records no verified processing receipt for either delivery.
export const archivedReservations: readonly ArchivedReservation[] = [
  {
    reservation: 1,
    transactionHash: '8f4e8a01ac17e8b9905f291b729ee79dca60a2969812c1c6c7056e7b5d1a0227',
    ledger: 4990380,
    eventId: '0021433518894649344-0000000000',
  },
  {
    reservation: 2,
    transactionHash: 'cb331742389ee61415315579ffcd3b0756a92706996df016078bd906c83596e3',
    ledger: 4990451,
    eventId: '0021433823837319168-0000000000',
  },
];
