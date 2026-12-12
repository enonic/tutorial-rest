// tag::origin[]
function allowedOrigin(): string {
  return app.config['cors.origin'] || '*';
}
// end::origin[]
