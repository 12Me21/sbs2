let perm_template = HTML`
<table class='perm-editor'>
	<thead><tr><th>User<th>Permissions
	<tbody $=body></tbody>
	<tfoot><tr><td>+</tfoot>
</table>
`
let perm_row_template = HTML`
<tr>
	<th $=user>
	<td $=controls>
`

class PermEditor {
	constructor() {
		this.list = []
		this.users = {__proto__:null}
		perm_template(this)
	}
	set_data(perms, users) {
		this.list = Object.entries(perms)
		this.users = users
		this.draw()
	}
	draw() {
		Lp.chain({
			values: {
				ids: this.list.map(x=>x[0]),
			},
			requests: [
				{type:'user', fields:'*', query:"id IN @ids"},
			],
		}, resp=>{
			console.log(resp, this.list)
			this.$body.fill(this.list.map(([id, perms])=>{
				id = +id
				let r = perm_row_template()
				if (id)
					r.$user.append(Draw.user_label(resp.user[~id]))
				else
					r.$user.append("(everyone)")
				r.$controls.textContent = perms
				return r.$root
			}))
		})
	}
}
