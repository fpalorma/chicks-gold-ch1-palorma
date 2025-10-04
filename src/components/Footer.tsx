import "./Footer.css";
const socialMediaIcons = [
  {
    name: "facebook",
    logo: "https://img.icons8.com/?size=100&id=118497&format=png&color=000000",
  },
  {
    name: "instagram",
    logo: "https://img.icons8.com/?size=100&id=32323&format=png&color=000000",
  },
  {
    name: "twitter",
    logo: "https://img.icons8.com/?size=100&id=13963&format=png&color=000000",
  },
  {
    name: "discord",
    logo: "https://img.icons8.com/?size=100&id=65646&format=png&color=000000",
  },
];
const payMethods = [
    {
        name: "Visa",
        img: "/visa.svg"
    },
    {
        name: "Mastercard",
        img: "/mastercard.svg"
    },
    {
        name: "American Express",
        img: "/american-express.svg"
    },
    {
        name: "Skrill",
        img: "/skrill.svg"
    },
    {
        name: "Bitcoin",
        img: "/bitcoin.svg"
    },

]
const stars = Array(5).fill(0);
export const Footer = () => { 
  return (
    <footer>
      <div className="pay-methods">
        <ul>
 {   payMethods.map((method)=>(
        <li  key={method.name} > <img className="method-img" src={method.img} alt={method.name} /></li>
    ))}
          <li>and 50+ more</li>
        </ul>
      </div>
      <div className="second-footer">
        <div className="social-media">
          <ul>
            {socialMediaIcons.map((icon) => (
              <li key={icon.name}>
                <img className="social-img" src={icon.logo} alt={icon.name} />
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-divider"></div>
        <div className="legal">
          <div className="div-column">
            <img
              className="chicks-logo"
              src="/chicks-logo-large.svg"
              alt="chicks-logo"
            />
            <p>support@chicksgold.com</p>
          </div>
          <div className="div-column">
            <h2>Chicks Gold</h2>
            <ul>
              <li>Games</li>
              <li>About Us</li>
              <li>Blog</li>
              <li>Sitemap</li>
            </ul>
          </div>
          <div className="div-column">
            <h2>Support</h2>
            <ul>
              <li>Contact Us</li>
              <li>FAQ</li>
            </ul>
          </div>
          <div className="div-column">
            <h2>Legal</h2>
            <ul>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Copyright policy</li>
            </ul>
          </div>
          <div className="stars-rated">
            {stars.map((_, index) => (
              <svg
                key={index}
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
              >
                <path
                  fill="#41c964"
                  d="m7.625 6.4l2.8-3.625q.3-.4.713-.587T12 2t.863.188t.712.587l2.8 3.625l4.25 1.425q.65.2 1.025.738t.375 1.187q0 .3-.088.6t-.287.575l-2.75 3.9l.1 4.1q.025.875-.575 1.475t-1.4.6q-.05 0-.55-.075L12 19.675l-4.475 1.25q-.125.05-.275.063T6.975 21q-.8 0-1.4-.6T5 18.925l.1-4.125l-2.725-3.875q-.2-.275-.288-.575T2 9.75q0-.625.363-1.162t1.012-.763z"
                />
              </svg>
            ))}
            <p>Trustpilot Reviews</p>
          </div>
        </div>
        <div className="copyright">
          <p>copyright 2017 - 2020 Chicksgold.com. All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
};
