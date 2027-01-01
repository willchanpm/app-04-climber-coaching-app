import { configuration, brisbaneToday } from "@/lib/booking";
import BookingForm from "./BookingForm";

export const dynamic = "force-dynamic";

export default function BookingPage() {
  return (
    <BookingForm available={Boolean(configuration())} today={brisbaneToday()} />
  );
}
