import React from 'react';
import Icon from '../../../components/AppIcon';

const ReportPrivacyNotice = () => {
  return (
    <div className="p-4 bg-muted/50 rounded-lg border border-border">
      <div className="flex items-start space-x-3">
        <Icon name="Shield" size={16} className="text-primary mt-0.5 flex-shrink-0" />
        <div className="text-sm">
          <p className="font-medium text-foreground mb-2">Privacy & Safety Notice</p>
          <ul className="text-muted-foreground space-y-1 text-xs">
            <li>• Your report will be reviewed by our moderation team within 24 hours</li>
            <li>• All reports are handled confidentially and anonymously</li>
            <li>• False reports may result in restrictions on your account</li>
            <li>• We take all safety concerns seriously and investigate thoroughly</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ReportPrivacyNotice;