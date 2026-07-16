/** Thrown for any non-2xx response from the Synapse MCP Gateway. */
export class SynapseApiError extends Error {
  readonly status: number
  readonly body: unknown

  constructor(message: string, status: number, body: unknown) {
    super(message)
    this.name = 'SynapseApiError'
    this.status = status
    this.body = body
  }
}
