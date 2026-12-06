import { Link } from 'react-router-dom';
import { archivedReservations, traceEvidenceUrl } from './traceArchive';

export function PublicTraces({ transactionHash }: { transactionHash?: string }) {
  if (transactionHash === undefined) {
    return (
      <div className="content traces">
        <div className="page-head">
          <div>
            <h1>Public testnet traces</h1>
            <p>These are archived observations from the October 6, 2026 Stellar testnet smoke test.</p>
          </div>
        </div>
        <ul className="panel trace-list">
          {archivedReservations.map((trace) => (
            <li key={trace.transactionHash}>
              <Link to={`/traces/${trace.transactionHash}`}>
                Reservation {trace.reservation}
              </Link>
              <span>Ledger {trace.ledger.toLocaleString('en-US')}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const trace = archivedReservations.find((entry) => entry.transactionHash === transactionHash.toLowerCase());

  return (
    <div className="content traces">
      <Link className="trace-back" to="/traces">Back to public testnet traces</Link>
      {!trace ? (
        <div className="page-head">
          <h1>No published trace for this transaction</h1>
        </div>
      ) : (
        <>
          <div className="page-head">
            <div>
              <div className="eyebrow">STELLAR TESTNET ARCHIVE</div>
              <h1>Reservation {trace.reservation}</h1>
            </div>
          </div>
          <section className="panel" aria-labelledby="trace-event">
            <h2 id="trace-event">Contract event</h2>
            <dl className="trace-details">
              <dt>Transaction hash</dt>
              <dd><code>{trace.transactionHash}</code></dd>
              <dt>Event ID</dt>
              <dd><code>{trace.eventId}</code></dd>
              <dt>Ledger</dt>
              <dd>{trace.ledger.toLocaleString('en-US')}</dd>
            </dl>
            <a href={traceEvidenceUrl}>Read the pinned backend report</a>
          </section>
          <section className="panel" aria-labelledby="trace-journey">
            <h2 id="trace-journey">Event journey</h2>
            <ol className="trace-journey">
              <li>Contract emitted reservation</li>
              <li>SoroPulse captured event</li>
              <li>Receiver accepted delivery · HTTP 202</li>
              <li className="notice">
                <div>
                  <strong>Processing unconfirmed</strong>
                  <p>The receiver accepted the request. No processing receipt was verified for this delivery.</p>
                  <p>The processing outcome is unknown. A failure was not established.</p>
                </div>
              </li>
            </ol>
          </section>
        </>
      )}
    </div>
  );
}
