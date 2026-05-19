import { useState } from 'react'

export default function TosModal({ onAccept, onDecline }) {
  const [agreed, setAgreed] = useState(false)

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="tos-title">
      <div className="modal">
        <div className="modal-header">
          <p className="modal-eyebrow">Before you submit</p>
          <h2 className="modal-title" id="tos-title">Terms of Participation</h2>
        </div>

        <div className="modal-body">
          <h3>1. Purpose of Data Collection</h3>
          <p>
            HDT Travel Agency ("we", "our", "the organiser") collects the information provided
            in this form solely for the purpose of understanding participant travel preferences
            and tailoring research or service recommendations accordingly.
          </p>

          <h3>2. What We Collect</h3>
          <p>We collect the following personal and preference data:</p>
          <ul>
            <li>Name and age range</li>
            <li>Country of residence</li>
            <li>Field of study or work</li>
            <li>Hobbies and interests</li>
            <li>Favourite places and lifestyle preferences</li>
          </ul>

          <h3>3. How Your Data Is Used</h3>
          <p>
            Your responses will be used exclusively for internal research and analysis. Data
            will not be sold, rented, or shared with any third party for commercial purposes.
            Aggregated and anonymised findings may be used in reports or publications, in which
            case no individual will be identifiable.
          </p>
          <p>
            Your profile information will also be used to inform an AI agent, which will use
            it to personalise interactions and recommendations based on your stated preferences
            and background.
          </p>

          <h3>4. Data Storage & Security</h3>
          <p>
            Responses are stored locally by the organiser in a secure environment. We apply
            reasonable technical and organisational measures to protect your data against
            unauthorised access, loss, or disclosure. Data will be retained only for as long
            as necessary to fulfil the stated purpose.
          </p>

          <h3>5. Your Rights</h3>
          <p>You have the right to:</p>
          <ul>
            <li>Access the personal data we hold about you</li>
            <li>Request correction or deletion of your data at any time</li>
            <li>Withdraw your consent after submission by contacting the study coordinator</li>
          </ul>
          <p>
            Withdrawal of consent will not affect the lawfulness of any processing carried out
            prior to that withdrawal.
          </p>

          <h3>6. Voluntary Participation</h3>
          <p>
            Participation is entirely voluntary. You may decline to answer any question or
            withdraw at any point without consequence. Submission of this form constitutes
            informed consent to the collection and use of your data as described above.
          </p>

          <h3>7. Contact</h3>
          <p>
            For questions regarding your data or these terms, please contact your study
            coordinator or the HDT Travel Agency team directly.
          </p>
        </div>

        <div className="modal-footer">
          <label className="tos-check-row">
            <input
              type="checkbox"
              checked={agreed}
              onChange={e => setAgreed(e.target.checked)}
            />
            <span className="tos-check-label">
              I have read and understood the Terms of Participation, and I consent to my
              data being collected and used as described.
            </span>
          </label>

          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onDecline}>
              Decline
            </button>
            <button
              type="button"
              className="btn btn-accent"
              onClick={onAccept}
              disabled={!agreed}
              style={{ opacity: agreed ? 1 : .4, cursor: agreed ? 'pointer' : 'not-allowed' }}
            >
              Accept & Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
