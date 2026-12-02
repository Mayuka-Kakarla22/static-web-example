function App() {
  const stages = [
    { name: 'Source', detail: 'GitHub repository' },
    { name: 'Build', detail: 'AWS CodeBuild' },
    { name: 'Deploy', detail: 'Amazon S3' },
  ];

  return (
    <div className="App">
      <header className="App-header">
        <div className="App-badge">Deployed by AWS CodePipeline</div>
                <h1>Static Web Example - Updated by Mayuka</h1>
        <p>
          Edit <code>src/App.js</code>, push to GitHub, and the pipeline will rebuild and redeploy this page.
        </p>
        <div className="App-stages">
          {stages.map((s, i) => (
            <div key={s.name} className="App-stage">
              <span className="App-step">{i + 1}</span>
              <strong>{s.name}</strong>
              <small>{s.detail}</small>
            </div>
          ))}
        </div>
        <p className="App-footer">Lab 10 &middot; DevOps CI/CD with Terraform</p>
      </header>
    </div>
  );
}

export default App;
