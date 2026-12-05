import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { track } from "@vercel/analytics";
import "./PricingPreview.css";

type Option = {
  className?: string;
  tag?: string;
  title: string;
  price: string;
};

type Plan = "group" | "personal";

// Home page snapshot of the prices on the Services page. Titles, prices and
// "Most Popular" tags come from the Services text so the two never disagree.
function PricingPreview({
  localizedPath,
}: {
  localizedPath: (path: string) => string;
}) {
  const { t } = useTranslation();
  const [plan, setPlan] = useState<Plan>("group");

  const isGroup = plan === "group";
  const options = t(
    isGroup ? "services.memberships.options" : "services.personal.options",
    { returnObjects: true },
  ) as Option[];
  const short = t(
    isGroup ? "home.pricing.groupShort" : "home.pricing.personalShort",
    { returnObjects: true },
  ) as string[];
  const units = t(
    isGroup ? "home.pricing.groupUnits" : "home.pricing.personalUnits",
    { returnObjects: true },
  ) as string[];

  const tabs: { id: Plan; label: string }[] = [
    { id: "group", label: t("home.pricing.groupTab") },
    { id: "personal", label: t("home.pricing.personalTab") },
  ];

  const detailsHash = isGroup ? "#membership-options" : "#pricing";

  return (
    <section className="pricing-preview" aria-labelledby="pricing-title">
      <div className="pricing-inner">
        <div className="pricing-head">
          <div>
            <p className="eyebrow dark">{t("home.pricing.eyebrow")}</p>
            <h2 id="pricing-title">{t("home.pricing.title")}</h2>
          </div>
          <p>{t("home.pricing.text")}</p>
        </div>

        <div
          className="pricing-tabs"
          role="tablist"
          aria-label={t("home.pricing.tabsLabel")}
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`pricing-tab-${tab.id}`}
              aria-selected={plan === tab.id}
              aria-controls="pricing-panel"
              className={plan === tab.id ? "active" : ""}
              onClick={() => {
                setPlan(tab.id);
                track("Home Pricing Tab", { plan: tab.id });
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div
          className="pricing-grid"
          id="pricing-panel"
          role="tabpanel"
          aria-labelledby={`pricing-tab-${plan}`}
          key={plan}
        >
          {options.map((option, index) => (
            <Link
              key={option.title}
              to={localizedPath(`/services${detailsHash}`)}
              className={`price-card ${option.tag ? "popular" : ""}`.trim()}
              onClick={() =>
                track("Home Pricing Card", { plan, option: option.title })
              }
            >
              <div className="price-card-top">
                <h3>{option.title}</h3>
                {option.tag && <span className="price-tag">{option.tag}</span>}
              </div>
              <p>{short[index]}</p>
              <div className="price-amount">
                <strong>{option.price}</strong>
                {units[index] && <span>{units[index]}</span>}
              </div>
            </Link>
          ))}
        </div>

        <div className="pricing-foot">
          <p>
            {isGroup
              ? t("home.pricing.groupNote")
              : t("home.pricing.personalNote")}
          </p>

          <div className="pricing-actions">
            <Link
              to={localizedPath(`/services${detailsHash}`)}
              className="pricing-details-link"
              onClick={() =>
                track("Home Pricing Full Details", { plan })
              }
            >
              {isGroup
                ? t("home.pricing.groupLink")
                : t("home.pricing.personalLink")}
              <span aria-hidden="true">→</span>
            </Link>

            <Link
              to={localizedPath("/reserve")}
              className="btn primary"
              onClick={() =>
                track("Book Free Trial Home", { location: "Pricing Preview" })
              }
            >
              {t("home.pricing.trialButton")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PricingPreview;
