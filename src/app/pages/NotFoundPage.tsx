import { Link } from "react-router";
import { BODY, Label, PAPER, SECTION_TITLE } from "../components/editorial";

export function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-6" style={{ backgroundColor: PAPER }}>
      <Label>404</Label>
      <h1 className="mb-4" style={SECTION_TITLE}>Page Not Found</h1>
      <p className="mb-8" style={BODY}>The page you are looking for does not exist.</p>
      <Link to="/" className="am-link">Return Home</Link>
    </div>
  );
}
