if all child called in the parent then any child can access the parent state data not need to pass in the all child like below

<parent>
<child1></child1>
<child2></child2>
<child3></child3>
</parent>


if child are called in the sibiling house then the can not access parent state data directly all child should be received parent data as a prop then can receive
<parent>
<child1>
<child2>
<child3></child3>
</child2>
</child1>
</parent>
