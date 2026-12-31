import BookingPage from '../../pages/BookingPage';
/** Shared booking flow keeps validation and handoff identical in both entry points. */
export default function AssistantBooking() {
  return <div className="min-w-0 w-full [&>div]:px-0 [&>div]:pt-0 [&>div]:pb-0"><BookingPage embedded /></div>;
}
