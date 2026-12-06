import {privacyPolicyPath} from '../../content/site';

export function PrivacyNotice() {
  return (
    <p className="privacy-notice">
      Надсилаючи заявку, ви погоджуєтесь з{' '}
      <a href={privacyPolicyPath} target="_blank" rel="noopener noreferrer">політикою конфіденційності</a>.
    </p>
  );
}
