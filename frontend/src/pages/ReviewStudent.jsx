import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";

import * as api from "../api";
import { FeedbackForm } from "./MatchingFeedbackForm";

export function ReviewStudent() {
  const { uuid } = useParams();
  const { pathname } = useLocation();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [responseRecorded, setResponseRecorded] = useState(false);
  const [recordedResponse, setRecordedResponse] = useState(null);
  const [isMatched, setIsMatched] = useState(false);
  const [studentName, setStudentName] = useState("The student");

  const requestedResponse = pathname.includes("accept") ? "accept" : "reject";

  useEffect(() => {
    setLoading(true);
    let serverResponseValue = null;

    Promise.all([
      api.getProposalActive(uuid).then(({ data }) => {
        setIsMatched(data.is_matched);
        setStudentName(data.student_name);
        serverResponseValue = data.response_value;
      }),
      api.updateReviewStudent(uuid, { response: requestedResponse }),
    ])
      .then(() => {
        setRecordedResponse(requestedResponse);
        setResponseRecorded(true);
      })
      .catch((err) => {
        if (err.response && err.response.data?.error === "Response already recorded") {
          setRecordedResponse(serverResponseValue || requestedResponse);
          setResponseRecorded(true);
        } else {
          setError(true);
        }
      })
      .finally(() => {
        setLoading(false);
      });
  }, [uuid, requestedResponse]);

  return (
    <div className="panel">
      {loading && <p>Loading…</p>}
      {error && (
        <div className="alert alert-danger">
          Something went wrong. Please contact us at mentors@example.com.
        </div>
      )}
      {responseRecorded && recordedResponse === "accept" && !isMatched && (
        <div className="alert alert-success">Your response has been recorded.</div>
      )}
      {responseRecorded && recordedResponse === "accept" && isMatched && (
        <div className="alert alert-warning">
          Thank you for your interest! {studentName} is no longer looking for a mentor, so we will
          be on the lookout for another stellar student for you!
        </div>
      )}
      {responseRecorded && recordedResponse && (
        <FeedbackForm
          uuid={uuid}
          response={recordedResponse}
          updateResponse={api.partialUpdateReviewStudent}
        />
      )}
    </div>
  );
}
