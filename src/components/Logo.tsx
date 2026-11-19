import logo from "../assets/logo.webp";
import logoWhite from "../assets/logo-white.webp";

export default function Logo({ inverse = false }: { inverse?: boolean }) {
  return (
    <div className={`logo ${inverse ? "logo-inverse" : ""}`}>
      {inverse ? (
        <img src={logoWhite} alt="CESS Unilag" width={640} height={162} />
      ) : (
        <img src={logo} alt="CESS Unilag" width={512} height={130} />
      )}
    </div>
  );
}
