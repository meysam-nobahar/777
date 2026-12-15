
import { useRef, useState, type FormEvent } from 'react';
import { siteConfig } from '../config/site';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export default function VerifyPage() {
  const [code, setCode] = useState('');
  const [checkedCode, setCheckedCode] = useState<string | null>(null);
  const [error, setError] = useState('');

  const inputRef = useRef<HTMLInputElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);

  useDocumentMeta(
    `Verify Product | ${siteConfig.brandName}`,
    'Use the Real 777 Labs product verification to check a product code.',
    true,
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedCode = code.trim();

    if (!trimmedCode) {
      setError('Enter a product code to continue.');
      inputRef.current?.focus();
      return;
    }

    setError('');
    setCheckedCode(trimmedCode);

    window.requestAnimationFrame(() => {
      resultRef.current?.focus();
    });
  };

  const handleReset = () => {
    setCheckedCode(null);
    setCode('');
    setError('');

    window.requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  };

  return (
    <section className="verify-page" aria-labelledby="verify-title">
      <div className="container verify-layout">

        <div className="verify-intro">
          <span
            className="verify-intro__rule"
            aria-hidden="true"
          />

          <p className="verify-intro__eyebrow">
            Product verification
          </p>

          <h1 id="verify-title" className="verify-intro__title">
            Verify a product
          </h1>

          <p className="verify-intro__text">
            Enter the product code supplied with the packaging to check it against the{' '}
            {siteConfig.brandName} product record.
          </p>
        </div>

        <div className="verify-card">
          {checkedCode === null ? (
            <form
              className="verify-form"
              onSubmit={handleSubmit}
              noValidate
            >
              <div className="verify-form__heading">
                <span
                  className="verify-form__step"
                  aria-hidden="true"
                >
                  01
                </span>

                <h2 className="verify-form__title">
                  Enter your product code
                </h2>
              </div>

              <label
                className="verify-form__label"
                htmlFor="product-code"
              >
                Product code
              </label>

              <input
                ref={inputRef}
                className="verify-form__input"
                id="product-code"
                name="product-code"
                type="text"
                value={code}
                onChange={(event) => {
                  setCode(event.target.value);

                  if (error) {
                    setError('');
                  }
                }}
                placeholder="Enter product code"
                autoComplete="off"
                spellCheck={false}
                maxLength={64}
                aria-invalid={error ? true : undefined}
                aria-describedby={
                  error
                    ? 'product-code-hint product-code-error'
                    : 'product-code-hint'
                }
              />

              <p
                className="verify-form__hint"
                id="product-code-hint"
              >
                Use the letters and numbers exactly as they appear on the packaging.
              </p>

              {error && (
                <p
                  className="verify-form__error"
                  id="product-code-error"
                  role="alert"
                >
                  {error}
                </p>
              )}

              <button
                className="button verify-form__submit"
                type="submit"
              >
                Verify product
              </button>

              <p className="verify-form__privacy">
                No account needed. Codes are not stored.
              </p>
            </form>
          ) : (
            <div className="verify-result">
              <div className="verify-result__topline">
                <span className="verify-result__badge">
                  Preview result
                </span>

                <span
                  className="verify-result__mark"
                  aria-hidden="true"
                >
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 26 26"
                    fill="none"
                  >
                    <path
                      d="M6.5 13.4l4.2 4.2 8.8-9.2"
                      stroke="currentColor"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </div>

              <h2
                className="verify-result__title"
                ref={resultRef}
                tabIndex={-1}
              >
                Product verified
              </h2>

              <div
                className="verify-result__summary"
                aria-live="polite"
              >
                <p>
                  This code is shown as an approved{' '}
                  {siteConfig.brandName} product in this preview.
                </p>

                <p>
                  Live verification will confirm the code against
                  the brand's product records.
                </p>
              </div>

              <div className="verify-result__code">
                <span>Code entered</span>
                <strong>{checkedCode}</strong>
              </div>

              <button
                className="button button--secondary verify-result__reset"
                type="button"
                onClick={handleReset}
              >
                Verify another code
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
}
