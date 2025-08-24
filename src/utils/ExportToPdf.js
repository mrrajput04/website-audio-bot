const exportToPDF = () => {
	const reportContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Website Audit Report - ${auditResults.url}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; line-height: 1.6; }
            .header { background: #1e40af; color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
            .score-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin: 20px 0; }
            .score-card { background: #f8fafc; padding: 20px; border-radius: 8px; text-align: center; border: 1px solid #e2e8f0; }
            .score { font-size: 2em; font-weight: bold; margin: 10px 0; }
            .score.good { color: #16a34a; }
            .score.average { color: #d97706; }
            .score.poor { color: #dc2626; }
            .section { margin: 30px 0; padding: 20px; background: white; border-radius: 8px; border: 1px solid #e2e8f0; }
            .section h2 { color: #1e40af; border-bottom: 2px solid #1e40af; padding-bottom: 10px; }
            .issues { margin: 20px 0; }
            .issue { padding: 10px; margin: 5px 0; border-radius: 4px; border-left: 4px solid; }
            .error { background: #fee2e2; border-color: #dc2626; color: #7f1d1d; }
            .warning { background: #fef3c7; border-color: #d97706; color: #92400e; }
            .success { background: #dcfce7; border-color: #16a34a; color: #14532d; }
            .metrics { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; margin: 20px 0; }
            .metric { background: #f1f5f9; padding: 15px; border-radius: 6px; }
            .metric-label { font-weight: bold; color: #475569; }
            .metric-value { font-size: 1.2em; color: #1e293b; }
            @media print { body { margin: 0; } .header { background: #1e40af !important; -webkit-print-color-adjust: exact; } }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Website Audit Report</h1>
            <p><strong>URL:</strong> ${auditResults.url}</p>
            <p><strong>Generated:</strong> ${new Date(auditResults.timestamp).toLocaleString()}</p>
            <p><strong>Overall Score:</strong> ${auditResults.overallScore}/100</p>
          </div>
          
          <div class="score-grid">
            <div class="score-card">
              <div class="score ${auditResults.seo.score >= 90 ? 'good' : auditResults.seo.score >= 70 ? 'average' : 'poor'}">${auditResults.seo.score}</div>
              <div><strong>SEO Score</strong></div>
            </div>
            <div class="score-card">
              <div class="score ${auditResults.performance.score >= 90 ? 'good' : auditResults.performance.score >= 70 ? 'average' : 'poor'}">${auditResults.performance.score}</div>
              <div><strong>Performance Score</strong></div>
            </div>
            <div class="score-card">
              <div class="score ${auditResults.mobile.score >= 90 ? 'good' : auditResults.mobile.score >= 70 ? 'average' : 'poor'}">${auditResults.mobile.score}</div>
              <div><strong>Mobile Score</strong></div>
            </div>
            <div class="score-card">
              <div class="score ${auditResults.accessibility.score >= 90 ? 'good' : auditResults.accessibility.score >= 70 ? 'average' : 'poor'}">${auditResults.accessibility.score}</div>
              <div><strong>Accessibility Score</strong></div>
            </div>
          </div>
          
          <div class="section">
            <h2>SEO Analysis</h2>
            <div class="metrics">
              <div class="metric">
                <div class="metric-label">Title Length</div>
                <div class="metric-value">${auditResults.seo.metrics.titleLength} characters</div>
              </div>
              <div class="metric">
                <div class="metric-label">Meta Description Length</div>
                <div class="metric-value">${auditResults.seo.metrics.metaDescLength} characters</div>
              </div>
              <div class="metric">
                <div class="metric-label">H1 Tags</div>
                <div class="metric-value">${auditResults.seo.metrics.h1Count}</div>
              </div>
              <div class="metric">
                <div class="metric-label">Images Missing Alt Text</div>
                <div class="metric-value">${auditResults.seo.metrics.imagesMissingAlt}</div>
              </div>
              <div class="metric">
                <div class="metric-label">Internal Links</div>
                <div class="metric-value">${auditResults.seo.metrics.internalLinks}</div>
              </div>
              <div class="metric">
                <div class="metric-label">External Links</div>
                <div class="metric-value">${auditResults.seo.metrics.externalLinks}</div>
              </div>
            </div>
            <div class="issues">
              <h3>SEO Issues</h3>
              ${auditResults.seo.issues.map(issue =>
		`<div class="issue ${issue.type}">
                  <strong>${issue.type.toUpperCase()}:</strong> ${issue.message} <em>(${issue.impact} impact)</em>
                </div>`
	).join('')}
            </div>
          </div>
          
          <div class="section">
            <h2>Performance Analysis</h2>
            <div class="metrics">
              <div class="metric">
                <div class="metric-label">Load Time</div>
                <div class="metric-value">${auditResults.performance.loadTime?.toFixed(2) || 'N/A'}s</div>
              </div>
              <div class="metric">
                <div class="metric-label">First Contentful Paint</div>
                <div class="metric-value">${auditResults.performance.metrics.fcp.toFixed(2)}s</div>
              </div>
              <div class="metric">
                <div class="metric-label">Largest Contentful Paint</div>
                <div class="metric-value">${auditResults.performance.metrics.lcp.toFixed(2)}s</div>
              </div>
              <div class="metric">
                <div class="metric-label">Cumulative Layout Shift</div>
                <div class="metric-value">${auditResults.performance.metrics.cls.toFixed(3)}</div>
              </div>
              <div class="metric">
                <div class="metric-label">First Input Delay</div>
                <div class="metric-value">${auditResults.performance.metrics.fid.toFixed(0)}ms</div>
              </div>
              <div class="metric">
                <div class="metric-label">Time to First Byte</div>
                <div class="metric-value">${auditResults.performance.metrics.ttfb.toFixed(0)}ms</div>
              </div>
            </div>
            <div class="issues">
              <h3>Performance Opportunities</h3>
              ${auditResults.performance.opportunities.map(opp =>
		`<div class="issue warning">
                  <strong>OPPORTUNITY:</strong> ${opp.title} <em>(Potential savings: ${opp.savings}, Impact: ${opp.impact})</em>
                </div>`
	).join('')}
            </div>
          </div>
          
          <div class="section">
            <h2>Mobile & Accessibility Summary</h2>
            <div class="metrics">
              <div class="metric">
                <div class="metric-label">Mobile Score</div>
                <div class="metric-value">${auditResults.mobile.score}/100</div>
              </div>
              <div class="metric">
                <div class="metric-label">Accessibility Score</div>
                <div class="metric-value">${auditResults.accessibility.score}/100</div>
              </div>
              <div class="metric">
                <div class="metric-label">Alt Text Coverage</div>
                <div class="metric-value">${auditResults.accessibility.metrics.altTextCoverage}%</div>
              </div>
              <div class="metric">
                <div class="metric-label">Form Label Coverage</div>
                <div class="metric-value">${auditResults.accessibility.metrics.formLabelCoverage}%</div>
              </div>
            </div>
          </div>
          
          <div style="margin-top: 40px; padding: 20px; background: #f8fafc; border-radius: 8px; text-align: center;">
            <p><strong>Report generated by Website Audit Bot</strong></p>
            <p>For more detailed analysis and recommendations, please consult with a web development professional.</p>
          </div>
        </body>
      </html>
    `;

	const blob = new Blob([reportContent], { type: 'text/html' });
	const downloadUrl = URL.createObjectURL(blob);
	const a = document.createElement('a');
	a.href = downloadUrl;
	a.download = `audit-report-${new Date().toISOString().split('T')[0]}.html`;
	document.body.appendChild(a);
	a.click();
	document.body.removeChild(a);
	URL.revokeObjectURL(downloadUrl);
};

export default exportToPDF