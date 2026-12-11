import { Link, useLocation, useNavigate } from "react-router-dom";

type Props = {
  to: string;
  className: string;
  children: string;
};

export function ArchiveBackLink({ to, className, children }: Props) {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (state?.backTo === to) {
    return <button type="button" className={className} onClick={() => navigate(-1)}>{children}</button>;
  }

  return <Link to={to} className={className}>{children}</Link>;
}
