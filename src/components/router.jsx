import * as React from 'react'
import { Switch, Route, Router } from 'wouter'

import Home from '../pages/home'
import Login from '../pages/login'
import Profile from '../pages/profile'
import Post from '../pages/post'
import NewPost from '../pages/new'

export default () => (
  <Switch>
    <Route path="/" component={Home} />
    <Route path="/login" component={Login} />
    <Route path="/profile" component={Profile} />
    <Route path="/post" component={Post} />
    <Route path="/new" component={NewPost} />
  </Switch>
)
