/**
 * GENERATED CODE - DO NOT MODIFY
 */
import { XrpcClient, FetchHandler, FetchHandlerOptions } from '@atproto/xrpc'
import { schemas } from './lexicons'
import { CID } from 'multiformats/cid'
import * as UsPolhemAtprotoStarterPost from './types/us/polhem/atproto-starter/post'

export * as UsPolhemAtprotoStarterPost from './types/us/polhem/atproto-starter/post'

export class AtpBaseClient extends XrpcClient {
  us: UsNS

  constructor(options: FetchHandler | FetchHandlerOptions) {
    super(options, schemas)
    this.us = new UsNS(this)
  }

  /** @deprecated use `this` instead */
  get xrpc(): XrpcClient {
    return this
  }
}

export class UsNS {
  _client: XrpcClient
  polhem: UsPolhemNS

  constructor(client: XrpcClient) {
    this._client = client
    this.polhem = new UsPolhemNS(client)
  }
}

export class UsPolhemNS {
  _client: XrpcClient
  atprotoStarter: UsPolhemAtprotoStarterNS

  constructor(client: XrpcClient) {
    this._client = client
    this.atprotoStarter = new UsPolhemAtprotoStarterNS(client)
  }
}

export class UsPolhemAtprotoStarterNS {
  _client: XrpcClient
  post: PostRecord

  constructor(client: XrpcClient) {
    this._client = client
    this.post = new PostRecord(client)
  }
}

export class PostRecord {
  _client: XrpcClient

  constructor(client: XrpcClient) {
    this._client = client
  }

  async list(
    params: Omit<ComAtprotoRepoListRecords.QueryParams, 'collection'>,
  ): Promise<{
    cursor?: string
    records: { uri: string; value: UsPolhemAtprotoStarterPost.Record }[]
  }> {
    const res = await this._client.call('com.atproto.repo.listRecords', {
      collection: 'us.polhem.atproto-starter.post',
      ...params,
    })
    return res.data
  }

  async get(
    params: Omit<ComAtprotoRepoGetRecord.QueryParams, 'collection'>,
  ): Promise<{
    uri: string
    cid: string
    value: UsPolhemAtprotoStarterPost.Record
  }> {
    const res = await this._client.call('com.atproto.repo.getRecord', {
      collection: 'us.polhem.atproto-starter.post',
      ...params,
    })
    return res.data
  }

  async create(
    params: Omit<
      ComAtprotoRepoCreateRecord.InputSchema,
      'collection' | 'record'
    >,
    record: UsPolhemAtprotoStarterPost.Record,
    headers?: Record<string, string>,
  ): Promise<{ uri: string; cid: string }> {
    record.$type = 'us.polhem.atproto-starter.post'
    const res = await this._client.call(
      'com.atproto.repo.createRecord',
      undefined,
      { collection: 'us.polhem.atproto-starter.post', ...params, record },
      { encoding: 'application/json', headers },
    )
    return res.data
  }

  async delete(
    params: Omit<ComAtprotoRepoDeleteRecord.InputSchema, 'collection'>,
    headers?: Record<string, string>,
  ): Promise<void> {
    await this._client.call(
      'com.atproto.repo.deleteRecord',
      undefined,
      { collection: 'us.polhem.atproto-starter.post', ...params },
      { headers },
    )
  }
}
